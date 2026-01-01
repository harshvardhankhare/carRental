package com.carrental.carrental;

import org.hibernate.SessionFactory;
import org.hibernate.cfg.Configuration;


public class HibernateUtil {
    private static final SessionFactory session = buildSessionFactory();

    private static SessionFactory buildSessionFactory(){
        try{
                    return new Configuration()
                            .configure("hibernate.cfg.xml")
                            .buildSessionFactory();

        }catch (Throwable ex){
            throw  new RuntimeException(ex);
        }
    }
    public static SessionFactory getSessionFactory(){
        return session;
    }


}
