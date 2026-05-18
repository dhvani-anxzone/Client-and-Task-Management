import { AppError }from "../../../core/error/AppError";
import clientRepository from "../../../core/repositories/Client.repo";
import { deleteFromCloudinary } from "../../../config/cloudinary";
import { SortDirection } from "../../../core/types/QueryTypes";
import { uploadToCloudinary } from "../../../config/cloudinary";

class ClientService {
//create client
  async createClient(payload: any, file?: Express.Multer.File) {
    let logoUrl: string | null = null;
    if (file) {
    const uploaded = await uploadToCloudinary(file);
    logoUrl = uploaded.secure_url;
  }
    return clientRepository.create({
    ...payload,
    logo: logoUrl,
  });
  }

  //get all clients
  async getClients(query: any) {

    const options: any = {

      pagination: {
        page:
          Number(query.page) || 1,

        limit:
          Number(query.limit) || 10,
      },

      sort: query.sort
        ? [
            {
              field: query.sort,

              direction:
                SortDirection.ASC,
            },
          ]
        : [],

      include: [
        "tasks",
      ],
    };
//search
    if (query.q) {

      options.search = {
        term: query.q,

        fields: [
          "name",
          "email",
        ],
      };
    }

    return clientRepository.findWithQuery(options);
  }

  //gets client by id
  async getClientById(id: string) {

    const client =  await clientRepository.findById(
        id,
        {
          include: [
            "scopes",
            "tasks",
          ],
        }
      );

    if (!client) {

      throw AppError.notFound(
        "Client",
        id
      );
    }

    return client;
  }

  //update client
  async updateClient(
    id: string,
    payload: any, 
    file?: Express.Multer.File
  ) {

    const client =await clientRepository.findById(id);
    const updateData: any = { ...payload };

    if (!client) {

      throw AppError.notFound(
        "Client",
        id
      );
    }
  if (file) {
    if (client.logo) {
        await deleteFromCloudinary(client.logo).catch(() => {
          // Non-fatal: log but don't block the update
          console.warn(`Failed to delete old logo: ${client.logo}`);
        });
      }
       const uploaded = await uploadToCloudinary(file);
      updateData.logo = uploaded.secure_url;
    }
    await clientRepository.update({ id }, updateData);
    return this.getClientById(id);
  }

  //delete client
  async deleteClient(
    id: string
  ) {

    const client =
      await clientRepository.findById(
        id
      );

    if (!client) {

      throw AppError.notFound(
        "Client",
        id
      );
    }

    await clientRepository.delete(
      { id }
    );

    return true;
  }
}

export default new ClientService();